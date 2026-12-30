import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '21751549f6914370991142dea7cf7637'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '8a8e457209474914856efd792a29cda8'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '8074e50cc3a842638b928d2d82fbf7df'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: '39acb72c74614213bb5fd76785b7256e'
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: '0e3a5ea9e6a24ec9bdcccd1b77208fb8'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8363898f3c574497980a036f604a7391'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '6843a1c4043a4cbea8c39eb50f3ea631'
                    }
                }
            }
        }
    }
}
