# Pet Shop App

Sistema de gerenciamento de agendamentos para pet shop com interface moderna e funcionalidades completas de CRUD.

## Funcionalidades

- **Agendamentos por período**: Visualização organizada em três períodos (Manhã: 9h-12h, Tarde: 13h-18h, Noite: 19h-21h)
- **Seleção de data**: Navegue entre diferentes datas para visualizar agendamentos
- **CRUD completo**: Criar, editar e excluir agendamentos
- **Validação de horários**: Impede agendamentos fora dos horários permitidos
- **Prevenção de conflitos**: Não permite agendamentos duplicados no mesmo horário
- **Interface responsiva**: Design adaptado para desktop e mobile

## Stack Tecnológica

- **Framework**: Next.js 16 (App Router)
- **Linguagem**: TypeScript
- **Banco de dados**: PostgreSQL com Prisma ORM
- **Estilização**: Tailwind CSS v4
- **Componentes UI**: shadcn/ui, Radix UI
- **Formulários**: React Hook Form + Zod
- **Datas**: date-fns, react-day-picker
- **Máscaras**: react-imask
- **Notificações**: Sonner

## Pré-requisitos

- Node.js 20+
- PostgreSQL
- npm, yarn, pnpm ou bun

## Instalação

1. Clone o repositório:

```bash
git clone <repository-url>
cd pet-shop-app
```

2. Instale as dependências:

```bash
npm install
```

3. Configure o banco de dados:

```bash
npx prisma generate
npx prisma migrate dev
```

4. Configure as variáveis de ambiente:

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/petshop?schema=public"
```

## Comandos Disponíveis

```bash
# Iniciar o servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar o servidor de produção
npm run start

# Verificar tipos TypeScript
npm run validate:typecheck

# Lint do código
npm run lint

# Formatar código
npm run format
```

## Estrutura do Projeto

```
pet-shop-app/
├── app/
│   ├── actions.ts           # Server actions para CRUD
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx             # Página inicial com agenda
│   └── types/
│       └── appointment.ts   # Tipos TypeScript
├── components/
│   ├── appointment-form/    # Formulário de agendamento
│   ├── appointment-card/    # Card de agendamento
│   ├── date-picker/         # Seletor de data
│   ├── period-section/      # Seção por período
│   └── ui/                  # Componentes UI shadcn
├── lib/
│   └── prisma.ts            # Cliente Prisma
└── prisma/
    └── schema.prisma        # Schema do banco de dados
```

## Modelo de Dados

```prisma
model Appointment {
  id          String   @id @default(cuid())
  tutorName   String
  petName     String
  phone       String
  description String
  scheduleAt  DateTime
}
```

## Regras de Negócio

- **Horários permitidos**:
  - Manhã: 09:00 - 12:00
  - Tarde: 13:00 - 18:00
  - Noite: 19:00 - 21:00

- **Validações**:
  - Não é permitido agendar fora dos horários definidos
  - Não é permitido ter dois agendamentos no mesmo horário
  - Todos os campos são obrigatórios

## Desenvolvimento

O servidor de desenvolvimento será iniciado em [http://localhost:3000](http://localhost:3000).
