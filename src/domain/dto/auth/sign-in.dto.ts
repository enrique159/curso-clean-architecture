import { Validators } from '@/shared/validators'

export class SignInDto {
  private constructor(public email: string, public password: string) {}

  static create(object: { [key: string]: any }): [any, SignInDto?] {
    if (!object) return ['Body is required']
    const { email, password } = object
    if (!email) return ['Email is required']
    if (!password) return ['Password is required']
    if (password.length < 8) return ['Password must be at least 8 characters']
    if (!Validators.email.test(email)) return ['Email is invalid']
    return [undefined, new SignInDto(email, password)]
  }
}
