import TmdbClient from "../services/TmdbClient";

if(!process.argv[2]) {
    console.error('Please provide a movie ID');
    process.exit(1);
}else{
    TmdbClient.importMovieById(process.argv[2]);
}