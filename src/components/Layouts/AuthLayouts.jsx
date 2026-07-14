import { Link } from "react-router-dom";

const AuthLayouts = ({ children, title, type }) => {
    return (
        <div className="flex justify-center min-h-screen items-center">
            <div className="w-full max-w-xs border rounded-2xl p-6">
                <h1 className="text-3xl font-bold mb-2 text-blue-700">
                    {title}
                </h1>
                <p className="font-medium text-slate-500 mb-8">
                    Welcome, Please enter your details!
                </p>
                {children}
                <Navigation type={type}></Navigation>
            </div>
        </div>
    );
};

const Navigation = ({type}) => {
    if(type === 'login') {
        return (
            <p className="text-center text-sm mt-5">
                Don't have an account{" "}
                <Link to="/register" className="text-blue-700 font-bold">
                    Register
                </Link>
            </p>
        )
    } else {
        return (
            <p className="text-center text-sm mt-5">
                Already have an account{" "}
                <Link to="/login" className="text-blue-700 font-bold">
                    Login
                </Link>
            </p>
        )
    }
}

export default AuthLayouts;
