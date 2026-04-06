import PrivateRoute from './PrivateRoute'
export default (props) => <PrivateRoute {...props} roles={['admin']} />