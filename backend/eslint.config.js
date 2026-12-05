export default[
    {
        // only check .js file
        files : ['**/*.js'] ,
        rules : {
            semi : 'error',
            'no-unused-vars' : 'warn' // warn if variable are unused
    }
]