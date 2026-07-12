const Button = ({ children = ".....", variant = "bg-purple-700" }) => {
    return (
        <button
            className={`h-10 px-6 font-semibold ${variant} rounded-md text-white w-full`}
            type="submit"
        >
            {children}
        </button>
    );
};

export default Button;
