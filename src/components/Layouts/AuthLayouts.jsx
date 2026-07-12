const AuthLayouts = ({children, title}) => {
    return (
        <div className="w-full max-w-xs border rounded-2xl p-6">
            <h1 className="text-3xl font-bold mb-2 text-blue-700">{title}</h1>
            <p className="font-medium text-slate-500 mb-8">
                Welcome, Please enter your details!
            </p>
            {children}
        </div>
    );
};

export default AuthLayouts;
