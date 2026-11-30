import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Rate } from 'k6/metrics';

const BASE_URL = 'https://quickpizza.grafana.com';
const STATUS_OK = 200;

export const listarFrasesDuracao = new Trend('listar_frases_duracao', true);
export const taxaSucesso = new Rate('taxa_sucesso');

export const options = {
  // Rampa: começa com 7 VUs, chega a 92 VUs, total de 3,5 min (30s + 1m30s + 1m30s)
  stages: [
    { duration: '30s', target: 7 },
    { duration: '1m30s', target: 46 },
    { duration: '1m30s', target: 92 }
  ],
  thresholds: {
    // 90% das respostas abaixo de 6800ms
    http_req_duration: ['p(90)<6800'],
    // menos de 25% das requisições com erro
    http_req_failed: ['rate<0.25']
  }
};

export function handleSummary(data) {
  return {
    './src/output/index.html': htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true })
  };
}

export default function () {
  const resposta = http.get(`${BASE_URL}/api/quotes`, {
    headers: { Accept: 'application/json' }
  });

  listarFrasesDuracao.add(resposta.timings.duration);
  taxaSucesso.add(resposta.status === STATUS_OK);

  check(resposta, {
    'GET /api/quotes retorna 200': r => r.status === STATUS_OK,
    'GET /api/quotes retorna uma lista': r =>
      r.status === STATUS_OK && Array.isArray(r.json('quotes'))
  });

  sleep(1);
}
