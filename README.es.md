<p align="center"><img src="assets/demo.gif" alt="ARA 2029 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2029 logo" width="120"></p>

# ARA 2029 — Planificador de Escenarios de Autobús Autónomo

**Circuito sin conductor, paradas, intervalo y supervisión — dimensionados antes de que gire la primera rueda.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2029/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 2029 dimensiona un circuito de autobús sin conductor a partir de paradas, tiempos de parada, subidas y bajadas, velocidad e intervalo: tiempo de vuelta, flota necesaria, capacidad por hora, carga pico, factor de carga y qué paradas quedan sin supervisión en tu escenario.

- Cálculo real del dominio a partir de tu escenario JSON — sin matemáticas de fachada
- Panel oscuro premium único (vidrio, neón puntual, números grandes) hecho para este agente
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinística sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 2029](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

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

## Ejemplo de entrada

Consulta [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2029","porta":20290}` |
| GET | `/api/demo` | resumen de la demo determinística |
| POST | `/api/plan` | ejecuta tu escenario JSON |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN predeterminado, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Límites honestos: planificador local de escenarios con supuestos fijos de parada y velocidad que aportas. No certifica un servicio sin conductor y no sustituye la planificación de transporte, los análisis de seguridad ni a la autoridad de transporte.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
