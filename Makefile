.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara2029 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara2029 demo
grafico:
	./bin/ara2029 grafico assets/grafico.svg
serve:
	./bin/ara2029 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara2029 grafico /tmp/ara2029-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2029-grafico-check.svg
	./bin/ara2029 demo > /dev/null
	./bin/ara2029 plan exemplo/route.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
