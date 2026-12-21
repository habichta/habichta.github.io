.DEFAULT_GOAL := dev

.PHONY: dev
dev:
	bundle exec jekyll serve
