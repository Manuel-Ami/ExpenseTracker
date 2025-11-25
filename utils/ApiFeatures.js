class ApiFeatures{

    constructor(query,queryStr){
        this.query = query
        this.queryStr = queryStr;
    }


    filter(){
        const queryObj = { ...this.queryStr };
        const excludedFields = ['sort', 'fields', 'page', 'limit'];
        excludedFields.forEach(el => delete queryObj[el]);
        const convertNumericStrings = (obj) => {
            if (obj === null || typeof obj !== 'object') return obj;
            for (const key of Object.keys(obj)) {
                const val = obj[key];
                if (typeof val === 'string') {
                    const s = val.trim();
                    if (/^-?\d+(\.\d+)?$/.test(s)) {
                        obj[key] = s.includes('.') ? parseFloat(s) : parseInt(s, 10);
                    }
                } else if (Array.isArray(val)) {
                    obj[key] = val.map(item => {
                        if (typeof item === 'string' && /^-?\d+(\.\d+)?$/.test(item.trim())) {
                            const t = item.trim();
                            return t.includes('.') ? parseFloat(t) : parseInt(t, 10);
                        }
                        return (item && typeof item === 'object') ? convertNumericStrings(item) : item;
                    });
                } else if (val && typeof val === 'object') {
                    convertNumericStrings(val);
                }
            }
            return obj;
        };

        convertNumericStrings(queryObj);
        let querystring = JSON.stringify(queryObj);
        querystring = querystring.replace(/\b(gte|lte|lt|gt)\b/g, (match) => `$${match}`)

        console.log(`QueryString: ${querystring}`);
        const parsed = JSON.parse(querystring);

        console.log(`Parsed: ${parsed}`);
        this.query = this.query.find(parsed);   
        console.log(this.query);
        return this;
    }

    sort(){
        if(this.queryStr.sort){
            const sortBy = this.queryStr.sort.split(',').join(' ');
            this.query = this.query.sort(sortBy)
        }
        return this;
    }

    limitFields(){
        if(this.queryStr.fields){
            const fields = this.queryStr.fields.split(',').join(' ');
            this.query = this.query.select(fields)
        }else{
            this.query = this.query.select('-__v')
        }
        return this;
    }

    paginate(){
        const page = this.queryStr.page*1 || 1;
        const limit = this.queryStr.limit*1 || 8;
        const skip = (page - 1) * limit;
        this.query = this.query.skip(skip).limit(limit);

    
        return this;
        }
    }



module.exports = ApiFeatures;