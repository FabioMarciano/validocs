# Validocs

**Validocs** library for document and pattern validation.

# Collaborators

- Fabio Marciano <fabioamarciano@gmail.com>

# License

This project is licensed under the terms of the MIT license.

# Features

The current list of documents and patterns implemented on this project are:

- **CPF** \
   Cadastro Pessoas Físicas (_brazilian federal document required for natural persons_)
- **CNPJ** \
   Cadastro Nacional de Pessoas Jurídicas (_brazilian federal document required for legal persons_)
- **PIS** \
   Programa de Integração Social (_brazilian federal document required for natural persons_)
- **PHONE** \
   Brazilian landline and mobile numbers with DDD area codes and optional +55 country code

# Tests

## Regular test

```shell
$ npm run test
```

---

## Coverage

This command runs all tests and outputs a report<sup>1</sup> about its coverage.

```shell
$ npm run test:coverage
```

<sup>1</sup> The report outputs at **coverage** folder.

---

## Watching files

```shell
$ npm run test:watch
```

---

## ESLint

```shell
$ npm run lint
```

---

# Build

This command builds the distribuition<sup>1</sup>.

```shell
$ npm run build
```

<sup>1</sup> Outputs the **dist** folder

# Usage

Go to [validocs project wiki page](https://github.com/FabioMarciano/validocs/wiki) to see how to use it.
