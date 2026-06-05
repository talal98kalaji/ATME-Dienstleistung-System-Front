import DashboardIcon from '@mui/icons-material/SpaceDashboard'
import PeopleIcon from '@mui/icons-material/People'
import BusinessIcon from '@mui/icons-material/Business'
import WorkIcon from '@mui/icons-material/Work'
import PlaceIcon from '@mui/icons-material/Place'
import ChatIcon from '@mui/icons-material/Chat'
import {
  canManageAccounts,
  canManageCustomers,
} from '../../features/auth/roles'

// Nav items for the side drawer. `visible(user)` decides whether the entry
// shows; route-level access is still enforced by <ProtectedRoute>.
export const navItems = [
  {
    label: 'Dashboard',
    to: '/',
    icon: <DashboardIcon />,
    visible: () => true,
  },
  {
    label: 'Employees',
    to: '/employees',
    icon: <PeopleIcon />,
    visible: canManageAccounts,
  },
  {
    label: 'Customers',
    to: '/customers',
    icon: <BusinessIcon />,
    visible: canManageCustomers,
  },
  {
    label: 'Projects',
    to: '/projects',
    icon: <WorkIcon />,
    visible: () => true, // members see their own projects
  },
  {
    label: 'Operations',
    to: '/operations',
    icon: <PlaceIcon />,
    visible: () => true, // everyone has "my assignments"
  },
  {
    label: 'Chat',
    to: '/chat',
    icon: <ChatIcon />,
    visible: () => true,
  },
]
