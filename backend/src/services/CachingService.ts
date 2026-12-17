import apicache from 'apicache'

class CachingService {
    cache: any
    constructor() {
        // Set the cache
        this.cache = apicache.options({
            debug: true,
            respectCacheControl: true,
            appendKey: (req, res) => {
                const key = req.url
                return key
            }
        })
    }
    middleware() {
        return this.cache.middleware('5 minutes', (req: any, res: Response) => {
            if (process.env.NODE_ENV !== 'test') {
                if (
                    req.method === 'POST' ||
                    req.method === 'PUT' ||
                    req.method === 'DELETE' ||
                    req.method === 'PATCH'
                ) {
                    // clear the cache for POST, PUT, DELETE requests
                    return false
                }
                return true
            }
        })
    }
}

export default new CachingService()
