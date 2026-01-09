import { Link } from 'react-router-dom';


function Navbar() {
return (
<nav>
<Link to='/'>Notes</Link> |{' '}
<Link to='/add'>Add Note</Link>
</nav>
);
}


export default Navbar;