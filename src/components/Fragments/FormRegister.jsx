import InputForm from "../Elements/Input";
import Button from "../Elements/Button";

const FormRegister = () => {
    return (
        <form action="">
            <InputForm
                type="text"
                label="Fullname"
                name="fullname"
                placeholder="Insert your name here.."
            />
            <InputForm
                type="email"
                label="Email"
                name="email"
                placeholder="example@mail.com"
            />
            <InputForm
                type="password"
                label="Password"
                name="password"
                placeholder="******"
            />
            <InputForm
                type="password"
                label="Confirm Password"
                name="conrifmPassword"
                placeholder="******"
            />
            <Button variant="bg-blue-600">Register</Button>
        </form>
    );
};

export default FormRegister;
