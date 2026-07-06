import * as yup from 'yup';

export const loginSchema = yup.object({
  username: yup.string().email('Некорректный email').required('Email обязателен'),
  password: yup.string().min(6, 'Минимум 6 символов').required('Пароль обязателен'),
});
