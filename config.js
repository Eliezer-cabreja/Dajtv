/* Configuracion compartida por index.html y home.html

   - Para probar en localhost:  BASE = 'http://dns.d-kwubs.site:8080'
   - Para GitHub Pages (https): BASE = URL de tu Cloudflare Worker, sin "/" al final
     ejemplo: 'https://dajtv-api.tuusuario.workers.dev'
*/
const CONFIG = {
    BASE: 'https://dns.ruta5.xyz:8443',
    get API() { return this.BASE + '/player_api.php'; }
};
