import { Validators } from '@/shared/validators'

export class SignUpDto {
  private constructor(
    public name: string,
    public email: string,
    public password: string
  ) {}

  static create(object: { [key: string]: any }): [any, SignUpDto?] {
    if (!object) return ['Body is required']
    const { name, email, password } = object
    if (!name) return ['Name is required']
    if (!email) return ['Email is required']
    if (!password) return ['Password is required']
    if (password.length < 8) return ['Password must be at least 8 characters']
    if (!Validators.email.test(email)) return ['Email is invalid']
    return [undefined, new SignUpDto(name, email, password)]
  }
}
