
export default function withAuth(WrappedComponent) {
  return function (props) {
    const isLoggedIn = false;
    return isLoggedIn ? <WrappedComponent {...props} /> : <h3>
      You are not logged in
    </h3>
  }
}
