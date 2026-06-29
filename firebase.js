/**
 * CampusCare demo authentication helpers.
 * This file intentionally avoids Firebase or any backend auth calls.
 */

const DEMO_USER_DEFAULTS = {
  uid: 'demo-user-001',
  email: 'student@campuscare.demo',
  name: 'Demo Student',
  photoURL: null,
  studentId: 'DEMO/2026/001',
  faculty: 'Faculty of Computing, Engineering & Technology',
  department: 'Computer Science',
  level: '300L',
  phone: '08000000000',
  role: 'student',
};

function buildDemoUser(extraData = {}) {
  const now = new Date().toISOString();
  const seed = extraData.email || extraData.studentId || DEMO_USER_DEFAULTS.uid;
  return {
    ...DEMO_USER_DEFAULTS,
    uid: `demo-${String(seed).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'user'}`,
    loginAt: now,
    demoMode: true,
    ...extraData,
  };
}

function createDemoSession(extraData = {}) {
  const profile = buildDemoUser(extraData);
  Store.set('cc_user', profile);
  Store.set(`cc_profile_${profile.studentId || profile.uid}`, profile);
  return profile;
}

function persistUserSession(demoUser, extraData = {}) {
  return createDemoSession({ ...demoUser, ...extraData });
}

async function registerWithEmail(email, _password, extraData = {}) {
  const profile = createDemoSession({ ...extraData, email });
  return { user: profile };
}

async function loginWithEmail(email, _password) {
  const role = email.toLowerCase().includes('admin') ? 'admin' : 'student';
  const profile = createDemoSession({
    email,
    role,
    name: role === 'admin' ? 'Demo Admin' : 'Demo Student',
    studentId: role === 'admin' ? 'ADMIN-DEMO' : DEMO_USER_DEFAULTS.studentId,
  });
  return { user: profile };
}

async function loginWithGoogle() {
  const profile = createDemoSession({
    email: 'google.student@campuscare.demo',
    name: 'Google Demo Student',
  });
  return { user: profile };
}

async function sendPasswordReset(_email) {
  return Promise.resolve();
}

async function updateDisplayName(name) {
  const user = Store.get('cc_user');
  if (user) Store.set('cc_user', { ...user, name });
}

async function firebaseLogout() {
  Store.clear('cc_user');
  location.href = 'login.html';
}

function firebaseErrorMessage() {
  return 'Demo mode is enabled. No backend authentication is required.';
}

function onAuthReady(onUser) {
  const user = Store.get('cc_user') || createDemoSession();
  onUser?.(user);
}
