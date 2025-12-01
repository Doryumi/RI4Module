# RI4Module

Módulo de classes para gestão de empresa e clientes.

## Classes disponíveis

- **Telefone**: Representa um telefone com DDD e número
- **Endereco**: Representa um endereço completo
- **Cliente**: Representa um cliente com CPF privado
- **Empresa**: Representa uma empresa com CNPJ privado

## Instalação

```bash
npm install git+https://github.com/SEU_USUARIO/RI4Module.git
```

## Uso

```javascript
import { Telefone, Endereco, Cliente, Empresa } from 'ri4module'

const endereco = new Endereco('SP', 'São Paulo', 'Av Paulista', 1000)
const empresa = new Empresa('ABC LTDA', 'Mercado Online', '12.345.678/0001-90', endereco)
```
