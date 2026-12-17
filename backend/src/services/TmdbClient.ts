import fetch from 'node-fetch';
import dotenv from "dotenv-flow";
import { DataSource, DeepPartial } from 'typeorm';
import _ from 'lodash';

import Movie from '../mvc/movies/Movie.model';
import connectDb from '../database/createDbConnection';
import logger from './LoggingService';
import { log } from 'winston';
import { CreateLanguageDTO } from '../mvc/languages/Language.dto';
import Language from '../mvc/languages/Language.model';
import ProductionCompany from '../mvc/companies/ProductionCompany.model';
import { CreateCountryDTO } from '../mvc/countries/Country.dto';
import Country from '../mvc/countries/Country.model';
import { CreateProductionCompanyDTO } from '../mvc/companies/ProductionCompany.dto';
import { CreateMovieDTO } from '../mvc/movies/Movie.dto';


class TmdbClient {
    url: string;
    apiToken: string;
    headers: Record<string, string>;
    dataSource?: DataSource;
    timerId?: NodeJS.Timeout;

    constructor(url: string, apiToken: string) {
        this.url = url;
        this.apiToken = apiToken;
        this.headers = {
            accept: 'application/json',
            Authorization: `Bearer ${apiToken}`
        };
    }

    buildUrl(movieId: string) {
        return `${this.url}/movie/${movieId}?api_key=${this.apiToken}`;
    }

    async getMovieData(movieId: string) {
        const options = {
            method: 'GET',
            headers: this.headers
        };

        console.log(this.buildUrl(movieId));
        const response = await fetch(this.buildUrl(movieId), options)

        if (response.status !== 200) {
            console.log(await response.text());
            throw new Error(`Failed to get movie data: ${response.statusText} for movie ID ${movieId}`);
        }
        return response.json()
    }

    async importMovieById(movieId: string) {
        logger.info(`Importing movie with ID ${movieId} ...`);
        const movieReponse = await this.getMovieData(movieId) as Record<string, any>;
        const movieData:CreateMovieDTO = this.objToCameCase(movieReponse);
        const spokenLanguages = this.objToCameCase(movieReponse.spoken_languages);
        const productionCompanies = this.objToCameCase(movieReponse.production_companies);
        const productionCountries = this.objToCameCase(movieReponse.production_countries);
        logger.info(JSON.stringify(movieData, null, 2));

        // Rename tmdb_id to id
        movieData.tmdbId = movieData.id;
        movieData.id = undefined;

        // Connect to the database
        logger.info('Connecting to the database');
        const dataSourceInstance = await this.getDataSource();

        const movieRepository = dataSourceInstance.getRepository(Movie);
        const existingMovie = await movieRepository.findOne({ where: { tmdbId: movieData.tmdbId } });

        if (existingMovie) {
            logger.info(`Movie ${movieData.title} already exists`);
            logger.info("Skipping movie import...")
        } else {
            // Create the movie
            logger.info('Creating the movie');

            logger.info(JSON.stringify(movieData, null, 2));
            const languages = await this.createSpokenLanguages(spokenLanguages as CreateLanguageDTO[]);
            const companies = await this.createProductionCompanies(productionCompanies as any[]);
            const countries = await this.createProductionCountries(productionCountries as CreateCountryDTO[]);

            // creating movie with all relations
            const movie = movieRepository.create({
                ...movieData,
                spokenLanguages: languages,
                productionCompanies: companies,
                productionCountries: countries
            });

            await movieRepository.save(movie);

            logger.info(`Movie ${movie.title} has been imported`);
        }

        this.closeDataSource()
    }

    async importMovieList(movieIds: string[]) {
        for (const movieId of movieIds) {
            await this.importMovieById(movieId);
        };
    }

    async createSpokenLanguages(rawLanguages: CreateLanguageDTO[]) {
        logger.info('Creating spoken languages');
        const dataSourceInstance = await this.getDataSource();
        const languageRepository = dataSourceInstance.getRepository(Language);
        const languages: Language[] = [];
        for (const language of rawLanguages) {
            const existingLanguage = await languageRepository.findOneBy({ iso6391: language.iso6391  });

            if (existingLanguage) {
                logger.info(`Language ${language.name} already exists`);
                logger.info('Skipping language import...');
                languages.push(existingLanguage);
            } else {
                logger.info('Creating language');
                const createdLanguage = await languageRepository.save(language);
                logger.info(`Language ${language.name} has been imported`);
                languages.push(createdLanguage);
            }
        }

        return languages
    }

    async createProductionCompanies(rawCompanies: CreateProductionCompanyDTO[]) {
        logger.info('Creating production companies');
        const dataSourceInstance = await this.getDataSource();
        const companyRepository = dataSourceInstance.getRepository(ProductionCompany);
        const companies: ProductionCompany[] = [];
        for (const company of rawCompanies) {
            const existingCompany = await companyRepository.findOneBy({ id: company.id });

            if (existingCompany) {
                logger.info(`Company ${company.name} already exists`);
                logger.info('Skipping company import...');
                companies.push(existingCompany);
            } else {
                logger.info('Creating company');
                const createdCompany = await companyRepository.save(company);
                logger.info(`Company ${company.name} has been imported`);
                companies.push(createdCompany);
            }
        }

        return companies
    }

    async createProductionCountries(rawCountries: CreateCountryDTO[]) {
        logger.info('Creating production countries');
        const dataSourceInstance = await this.getDataSource();
        const countryRepository = dataSourceInstance.getRepository(Country);
        const countries: Country[] = [];
        for (const country of rawCountries) {
            const existingCountry = await countryRepository.findOneBy({ name: country.name });

            if (existingCountry) {
                logger.info(`Country ${country.name} already exists`);
                logger.info('Skipping country import...');
                countries.push(existingCountry);
            } else {
                logger.info('Creating country');
                const createdCountry = await countryRepository.save(country);
                logger.info(`Country ${country.name} has been imported`);
                countries.push(createdCountry);
            }
        }

        return countries
    }

    async getDataSource() {
        if (!this.dataSource) {
            this.dataSource = await connectDb();
        }
        return this.dataSource;
    }

    async closeDataSource() {
        if(!this.timerId) {
            this.timerId = setTimeout(() => {
                this.destroy();
            }, 1000);
        }else{
            clearTimeout(this.timerId);
            this.timerId = setTimeout(() => {
                this.destroy();
            }, 1000);
        }
    }

    destroy() {
        if (this.dataSource) {
            this.dataSource.destroy();
            console.log('Connection with the database closed');
        }
    }

    objToCameCase(obj: any): any {
        if (_.isObject(obj) && !_.isArray(obj)) {
          return _.reduce(obj, (acc, value, key) => {
            const camelKey = _.camelCase(key);
            acc[camelKey] = this.objToCameCase(value); // Recurse for nested objects
            return acc;
          }, {} as any);
        } else if (_.isArray(obj)) {
          return obj.map(item => this.objToCameCase(item)); // Recurse for array items
        }
        return obj;
      }

}


// Load environment variables
dotenv.config();

// Create the client
const tmdbClient = new TmdbClient(
    process.env.TMDB_API_URL as string,
    process.env.TMDB_API_KEY as string,
);

export default tmdbClient;