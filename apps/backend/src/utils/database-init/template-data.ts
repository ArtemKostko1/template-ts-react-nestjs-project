export type TemplateRole = { code: string; name: string };
export type TemplateUser = {
  email: string;
  fullName: string;
  phoneNumber: string;
  password: string;
  roleCode: string;
};

/** Шаблонные данные для инициализации БД. */
export const templateData = {
  roles: [
    { code: 'ADMIN', name: 'Администратор' },
    { code: 'MASTER', name: 'Мастер' },
    { code: 'MAJOR', name: 'Мажор' },
    { code: 'USER', name: 'Пользователь' },
  ] satisfies TemplateRole[],

  users: [
    {
      email: 'admin',
      fullName: 'Сидоров Сидор Сидорович',
      phoneNumber: '0000',
      password: 'password123',
      roleCode: 'ADMIN',
    },
    {
      email: 'master',
      fullName: 'Смирнов Смирон Смирнович',
      phoneNumber: '0000',
      password: 'password123',
      roleCode: 'MASTER',
    },
    {
      email: 'major',
      fullName: 'Иванов Иван Иванович',
      phoneNumber: '0000',
      password: 'password123',
      roleCode: 'MAJOR',
    },
    {
      email: 'user',
      fullName: 'Петров Петр Петрович',
      phoneNumber: '0000',
      password: 'password123',
      roleCode: 'USER',
    },
  ] satisfies TemplateUser[],
} as const;
