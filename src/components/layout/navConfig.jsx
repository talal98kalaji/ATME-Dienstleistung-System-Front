import DashboardIcon from '@mui/icons-material/SpaceDashboard'
import PeopleIcon from '@mui/icons-material/People'
import BusinessIcon from '@mui/icons-material/Business'
import WorkIcon from '@mui/icons-material/Work'
import PlaceIcon from '@mui/icons-material/Place'
import ChatIcon from '@mui/icons-material/Chat'
import { canManageAccounts, canManageCustomers } from '../../features/auth/roles'

// Nav items for the side drawer. `labelKey` is an i18n key resolved in the
// layout; `visible(user)` decides whether the entry shows; route-level access
// is still enforced by <ProtectedRoute>.
export const navItems = [
  {
    labelKey: 'modules.dashboard.label',
    to: '/',
    icon: <DashboardIcon />,
    visible: () => true,
  },
  {
    labelKey: 'modules.employees.label',
    to: '/employees',
    icon: <PeopleIcon />,
    visible: canManageAccounts,
  },
  {
    labelKey: 'modules.customers.label',
    to: '/customers',
    icon: <BusinessIcon />,
    visible: canManageCustomers,
  },
  {
    labelKey: 'modules.projects.label',
    to: '/projects',
    icon: <WorkIcon />,
    visible: () => true, // members see their own projects
  },
  {
    labelKey: 'modules.operations.label',
    to: '/operations',
    icon: <PlaceIcon />,
    visible: () => true, // everyone has "my assignments"
  },
  {
    labelKey: 'modules.chat.label',
    to: '/chat',
    icon: <ChatIcon />,
    visible: () => true,
  },
]
