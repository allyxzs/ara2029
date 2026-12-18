<p align="center"><img src="assets/demo.gif" alt="ARA 2029 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2029 logo" width="120"></p>

# ARA 2029 — Planejador de Cenários de Ônibus Autônomo

**Circuito sem motorista, paradas, intervalo e supervisão — dimensionados antes da primeira roda girar.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2029/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 2029 dimensiona um circuito de ônibus sem motorista a partir de paradas, tempos de embarque, embarques e desembarques, velocidade e intervalo: tempo de volta, frota necessária, capacidade por hora, carga de pico, fator de carga e quais paradas ficam sem supervisão no seu cenário.

- Cálculo real do domínio a partir do seu cenário JSON — sem matemática de fachada
- Dashboard escuro premium único (vidro, neon pontual, números grandes) feito para este agent
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 2029](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

TypeScript, standard library only — zero dependencies.

```bash
./bin/ara2029 demo
./bin/ara2029 plan exemplo/route.json
./bin/ara2029 grafico assets/grafico.svg
./bin/ara2029 serve   # http://127.0.0.1:20290
make check
```

## Demo determinística

```text
ARA 2029 — Autonomous Bus Scenario Planner (demo, 2026-12-18)
- Dorms                        score  54.25  watch    dwell 28s · 160 boardings/h · 70 alightings/h · load after stop 34.7 · UNSUPERVISED
- Labs                         score  55.38  watch    dwell 30s · 85 boardings/h · 120 alightings/h · load after stop 22.7 · UNSUPERVISED
- Station                      score  55.63  watch    dwell 40s · 45 boardings/h · 190 alightings/h · load after stop 3.3 · supervised
- Main Gate                    score  58.75  watch    dwell 35s · 210 boardings/h · 40 alightings/h · load after stop 22.7 · supervised
- Library                      score  71.88  good     dwell 25s · 130 boardings/h · 95 alightings/h · load after stop 27.3 · supervised
- Sports Hall                  score  73.75  good     dwell 22s · 60 boardings/h · 150 alightings/h · load after stop 22.7 · supervised
metrics: fleet_needed=3.00 · loop_time_min=20.45 · capacity_per_hour=300.00 · peak_load=34.67 · load_factor_pct=86.67 · unsupervised_stops=2.00
note: Supervision staff on shift at 0.5/bus: 1.5 supervisor(s) for 3 bus(es).
note: Load assumes even arrivals across the headway; dwell and speed are fixed scenario inputs.
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2029","porta":20290}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/plan` | rode seu cenário JSON |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Limites honestos: planejador local de cenários com premissas fixas de parada e velocidade fornecidas por você. Não certifica um serviço sem motorista e não substitui planejamento de transporte, análises de segurança nem o órgão de transporte.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
