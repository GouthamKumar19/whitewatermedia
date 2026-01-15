class InMemoryDatabase {
  constructor() {
    this.users = [];
    this.refreshTokens = [];
  }

  findUserByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  findUserById(id) {
    return this.users.find(user => user.id === id);
  }

  createUser(userData) {
    const user = {
      id: this.generateId(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.users.push(user);
    return user;
  }

  updateUser(id, updates) {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return null;
    
    this.users[index] = {
      ...this.users[index],
      ...updates,
      updatedAt: new Date()
    };
    return this.users[index];
  }

  deleteUser(id) {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return false;
    
    this.users.splice(index, 1);
    return true;
  }

  storeRefreshToken(token, userId) {
    this.refreshTokens.push({
      token,
      userId,
      createdAt: new Date()
    });
  }

  findRefreshToken(token) {
    return this.refreshTokens.find(rt => rt.token === token);
  }

  removeRefreshToken(token) {
    const index = this.refreshTokens.findIndex(rt => rt.token === token);
    if (index === -1) return false;
    
    this.refreshTokens.splice(index, 1);
    return true;
  }

  removeAllUserRefreshTokens(userId) {
    this.refreshTokens = this.refreshTokens.filter(rt => rt.userId !== userId);
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

module.exports = new InMemoryDatabase();
