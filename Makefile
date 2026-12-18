.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1721 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1721 demo

grafico:
	./bin/ara1721 grafico > assets/grafico.svg

serve:
	./bin/ara1721 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1721 grafico > /tmp/ara1721-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1721-grafico-check.svg
	./bin/ara1721 demo > /dev/null
	./bin/ara1721 fuel exemplo/fuel.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
