export class UserFactory {
  static createValidStandardUser() {
    const timestamp = Date.now();
    return {
      name: `Standard QA ${timestamp}`,
      email: `standard_${timestamp}@test.com`,
      password: 'password123'
    };
  }

  static createValidAdminUser() {
    const timestamp = Date.now();
    return {
      name: `Admin QA ${timestamp}`,
      email: `admin_${timestamp}@test.com`,
      password: 'password123'
    };
  }
}