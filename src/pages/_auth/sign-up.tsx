import { createFileRoute, Link } from '@tanstack/react-router'
import { email, z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import GoogleIcon from '/assets/google-icon.png'
import Logo from '/assets/logo.png'


export const Route = createFileRoute('/_auth/sign-up')({
  component: SignUp,
  head: () => ({
    meta: [
      {
        title: 'Sign up | Syntax Wear'
      },
    ],
  }),
})

function isValidCPF(cpf: string): boolean {
  if (!cpf) return false;

  // Remove tudo que não é dígito
  const onlyDigits = String(cpf).replace(/\D/g, '');

  // Deve ter 11 dígitos
  if (onlyDigits.length !== 11) return false;

  // Rejeita sequências com todos os dígitos iguais (ex: 00000000000, 11111111111...)
  if (/^(\d)\1{10}$/.test(onlyDigits)) return false;

  const nums = onlyDigits.split('').map(Number);

  // Calcula dígito verificador (primeiro)
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += nums[i] * (10 - i);
  }
  let remainder = sum % 11;
  const dig1 = remainder < 2 ? 0 : 11 - remainder;
  if (nums[9] !== dig1) return false;

  // Calcula dígito verificador (segundo)
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += nums[i] * (11 - i);
  }
  remainder = sum % 11;
  const dig2 = remainder < 2 ? 0 : 11 - remainder;
  if (nums[10] !== dig2) return false;

  return true;
}

const registerUserFormSchema = z.object({
  email: z
    .string()
    .nonempty('Campo obrigatório.'),
  password: z
    .string().nonempty('Campo obrigatorio.')
    .min(8, 'Verifique se a senha tem pelo menos 8 caracteres.'),
  confirmPassword: z
    .string()
    .nonempty('Informe a senha novamente.'),
  firstName: z
    .string()
    .nonempty('Campo obrigatório.')
    .transform((name) => {
      return name.trim().replace(/^\w/, (c) => c.toLocaleUpperCase())
    }),
  lastName: z
    .string()
    .nonempty('Campo obrigatório.').transform((name) => {
      return name.trim().replace(/^\w/, (c) => c.toLocaleUpperCase())
    }),
  cpf: z
    .string()
    .nonempty('Campo obrigatório.')
    .refine((cpf) => isValidCPF(cpf), {
      message: 'CPF inválido.',
      path: ['cpf'],
    }),
  dateBirth: z
    .date(),
  cellphone: z
    .string()
    .nonempty('Campo obrigatório.'),
}).refine(
  ({ password, confirmPassword }) => password === confirmPassword,
  {
    message: 'As senhas informadas não correspondem. Tente novamente.',
    path: ['confirmPassword'],
  }
);

type registerUserFormData = z.infer<typeof registerUserFormSchema>

function SignUp() {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    setError,
    reset
  } = useForm<registerUserFormData>({
    defaultValues: {
      email: '',
      password: '',

    },
    mode: 'onBlur',
    criteriaMode: 'all',
    resolver: zodResolver(registerUserFormSchema)
  })

  return (
    <section className="min-h-screen w-full flex justify-center items-center bg-[#f5f5f5] p-5">
      <div className="w-[450px] bg-white  rounded-2xl p-5 flex flex-col">
        {/* <h1 className="text-black text-3xl font-bold mb-6 text-center">
          Criar uma conta
        </h1> */}
        <Link to='/' className='self-center mb-3'>
          <img src={Logo} />
        </Link>

        {/* Form */}
        <form
          // onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 text-black"
        >
          {/* Email */}
          <div>
            <label className="text-xs text-gray-600">Email*</label>
            <input
              type="email"
              {...register('email')}
              className={`w-full border rounded-xs px-1  mt-1 focus:outline-none focus:ring-2 ${errors.email
                  ? 'border-red-500 focus:ring-red-400'
                  : 'border-gray-300 focus:ring-[#5433EB]'
                }`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">⚠ {errors.email.message}</p>
            )}
          </div>

          {/* Senha */}
          <div>
            <label className="text-xs text-gray-600">Senha*</label>
            <input
              type="password"
              {...register('password')}
              className={`w-full border rounded-xs px-1  mt-1 focus:outline-none focus:ring-2 ${errors.password
                  ? 'border-red-500 focus:ring-red-400'
                  : 'border-gray-300 focus:ring-[#5433EB]'
                }`}
            />
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">⚠ {errors.password.message}</p>
            )}
          </div>

          {/* Confirmar Senha */}
          <div>
            <label className="text-xs text-gray-600">Confirmar senha*</label>
            <input
              type="password"
              {...register('confirmPassword')}
              className={`w-full border rounded-xs px-1  mt-1 focus:outline-none focus:ring-2 ${errors.confirmPassword
                  ? 'border-red-500 focus:ring-red-400'
                  : 'border-gray-300 focus:ring-[#5433EB]'
                }`}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-600 mt-1">
                ⚠ {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Nome */}
          <div>
            <label className="text-xs text-gray-600">Nome*</label>
            <input
              type="text"
              {...register('firstName')}
              className="w-full border border-gray-300 rounded-xs px-1  mt-1 focus:outline-none focus:ring-2 focus:ring-[#5433EB]"
            />
            {errors.firstName && (
              <p className="text-xs text-red-600 mt-1">⚠ {errors.firstName.message}</p>
            )}
          </div>

          {/* Sobrenome */}
          <div>
            <label className="text-xs text-gray-600">Sobrenome*</label>
            <input
              type="text"
              {...register('lastName')}
              className="w-full border border-gray-300 rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 focus:ring-[#5433EB]"
            />
            {errors.lastName && (
              <p className="text-xs text-red-600 mt-1">⚠ {errors.lastName.message}</p>
            )}
          </div>

          {/* CPF */}
          <div>
            <label className="text-xs text-gray-600">CPF*</label>
            <input
              type="text"
              {...register('cpf')}
              className="w-full border border-gray-300 rounded-xs px-1  mt-1 focus:outline-none focus:ring-2 focus:ring-[#5433EB]"
            />
            {errors.cpf && (
              <p className="text-xs text-red-600 mt-1">⚠ {errors.cpf.message}</p>
            )}
          </div>

          {/* Data de nascimento */}
          <div>
            <label className="text-xs text-gray-600">Data de nascimento*</label>
            <input
              type="date"
              {...register('dateBirth')}
              className="w-full border border-gray-300 rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 focus:ring-[#5433EB]"
            />
            {errors.dateBirth && (
              <p className="text-xs text-red-600 mt-1">
                ⚠ {errors.dateBirth.message}
              </p>
            )}
          </div>

          {/* Celular */}
          <div>
            <label className="text-xs text-gray-600">Celular*</label>
            <input
              type="tel"
              {...register('cellphone')}
              className="w-full border border-gray-300 rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 focus:ring-[#5433EB]"
            />
            {errors.cellphone && (
              <p className="text-xs text-red-600 mt-1">⚠ {errors.cellphone.message}</p>
            )}
          </div>

          {/* Botão */}
          <button
            disabled={isSubmitting}
            className="bg-[#5433EB] text-white font-semibold uppercase rounded-md py-3 transition-all hover:bg-[#4028c7] disabled:opacity-50"
          >
            {isSubmitting ? 'Carregando...' : 'Continuar'}
          </button>
        </form>

        {/* Separador */}
        <div className="flex items-center my-6">
          <span className="flex-1 border-t border-gray-300"></span>
          <span className="px-3 text-gray-500 text-sm">OU</span>
          <span className="flex-1 border-t border-gray-300"></span>
        </div>

        {/* Social login */}
        <button className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-md py-3 hover:bg-gray-50 transition">
          <img src={GoogleIcon} className="w-5 h-5" />
          <span className="text-sm font-medium text-black">Continuar com Google</span>
        </button>

        {/* Link para login */}
        <p className="text-sm text-gray-600 mt-6 text-center">
          Já tem uma conta?{' '}
          <a href="/sign-in" className="text-[#5433EB] hover:underline">
            Entrar
          </a>
        </p>
      </div>
    </section>
  )
}
