import { uniqueId } from 'lodash';

interface MenuitemsType {
  [x: string]: any;
  id?: string;
  navlabel?: boolean;
  subheader?: string;
  title?: string;
  icon?: any;
  href?: string;
  children?: MenuitemsType[];
  chip?: string;
  chipColor?: string;
  variant?: string;
  external?: boolean;
}
import {
  IconHome,
  IconSchool,
  IconUsers,
  IconBookUpload,
  IconLogout,
  IconReportSearch
} from '@tabler/icons-react';

const Menuitems: MenuitemsType[] = [
  {
    navlabel: true,
    subheader: 'Menú',
  },
  {
    id: uniqueId(),
    title: 'Inicio',
    icon: IconHome,
    href: '/dashboard',
    chipColor: 'secondary',
  },
  {
    id: uniqueId(),
    title: 'Alumnos',
    icon: IconSchool,
    href: '/dashboard/students',
  },
  {
    id: uniqueId(),
    title: 'Usuarios',
    icon: IconUsers,
    href: '/dashboard/users',
  },
  {
    id: uniqueId(),
    title: 'Cargar excel',
    icon: IconBookUpload,
    href: '/dashboard/excel',
  },
  {
    id: uniqueId(),
    title: 'Generar Reporte',
    icon: IconReportSearch,
    href: '/dashboard/report',
  },
  {
    id: uniqueId(),
    title: 'Salir',
    icon: IconLogout,
    href: '/auth/login',
    onClick: () => {
      sessionStorage.removeItem('token');
      window.location.href = '/auth/login'; 
    },
  },
];

export default Menuitems;
