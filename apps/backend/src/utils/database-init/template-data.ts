export type TemplateRole = { code: string; name: string };
export type TemplateUser = {
  username: string;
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
      username: 'admin',
      fullName: 'Сидоров Сидор Сидорович',
      phoneNumber: '0000',
      password: 'password123',
      roleCode: 'ADMIN',
    },
    {
      username: 'master',
      fullName: 'Смирнов Смирон Смирнович',
      phoneNumber: '0000',
      password: 'password123',
      roleCode: 'MASTER',
    },
    {
      username: 'major',
      fullName: 'Иванов Иван Иванович',
      phoneNumber: '0000',
      password: 'password123',
      roleCode: 'MAJOR',
    },
    {
      username: 'user',
      fullName: 'Петров Петр Петрович',
      phoneNumber: '0000',
      password: 'password123',
      roleCode: 'USER',
    },
  ] satisfies TemplateUser[],
} as const;
