import Navbar from '../navbar';

const Layout = ({ children, navbar = true,  }) => {
    return (
        <>
            {navbar && <Navbar />}
            {children}
            {/* {footer && <Footer />} */}
        </>
    );
};

export default Layout;
