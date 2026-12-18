import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class RegisterDto {

    @IsNotEmpty({ message: "Name is required" })
    name: string;

    @IsEmail({}, { message: "Please enter a valid email" })
    email: string;

    @IsNotEmpty({ message: "Password is required" })
    @MinLength(8, { message: "Password must contain at least 8 characters" })
    password: string;
    
}