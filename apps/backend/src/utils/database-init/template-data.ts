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
      email: 'admin@gmail.com',
      fullName: 'Сидоров Сидор Сидорович',
      phoneNumber: '+375290000000',
      password: 'password123',
      roleCode: 'ADMIN',
    },
    {
      email: 'master@gmail.com',
      fullName: 'Смирнов Смирон Смирнович',
      phoneNumber: '+375290000000',
      password: 'password123',
      roleCode: 'MASTER',
    },
    {
      email: 'major@gmail.com',
      fullName: 'Иванов Иван Иванович',
      phoneNumber: '+375290000000',
      password: 'password123',
      roleCode: 'MAJOR',
    },
    {
      email: 'user@gmail.com',
      fullName: 'Петров Петр Петрович',
      phoneNumber: '+375290000000',
      password: 'password123',
      roleCode: 'USER',
    },
  ] satisfies TemplateUser[],
} as const;
