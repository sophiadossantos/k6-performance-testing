import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Rate } from 'k6/metrics';

const BASE_URL = 'https://jsonplaceholder.typicode.com';
const STATUS_OK = 200;

export const listarPostsDuracao = new Trend('listar_posts_duracao', true);
export const taxaSucesso = new Rate('taxa_sucesso');

export const options = {
  stages: [
    { duration: '5s', target: 3 },
    { duration: '10s', target: 5 },
    { duration: '5s', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    listar_posts_duracao: ['p(95)<800'],
    taxa_sucesso: ['rate>0.95']
  }
};

export function handleSummary(data) {
  return {
    './src/output/index.html': htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true })
  };
}

export default function () {
  const resposta = http.get(`${BASE_URL}/posts`, {
    headers: { Accept: 'application/json' }
  });

  listarPostsDuracao.add(resposta.timings.duration);
  taxaSucesso.add(resposta.status === STATUS_OK);

  check(resposta, {
    'GET /posts retorna 200': r => r.status === STATUS_OK,
    'GET /posts retorna uma lista': r => Array.isArray(r.json())
  });

  sleep(1);
}
