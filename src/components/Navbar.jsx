function Navbar(){
    return(
        <nav className="Navbar">
            <h2 className="logo">ShopEase</h2>
            <input type="text" placeholder="search for product"></input>
            <div className="navlinks">
                <a>Home</a>
                <a>Login</a>
                <a>Cart</a>
            </div>

        </nav>
    )
}
export default Navbar;

