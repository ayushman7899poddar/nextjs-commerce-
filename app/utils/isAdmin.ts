const isAdmin = (s: string): boolean => {
  if (s === 'ADMIN') {
    return true;
  }
  return false;
};

export default isAdmin;
