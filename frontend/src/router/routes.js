const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      
      { path: '/login', component: () => import('src/pages/Auth/LoginPage.vue') },
      { path: '/register', component: () => import('src/pages/Auth/RegisterPage.vue') },
      { path: 'grade6/math/mathlesson1', component: () => import('pages/Grade6/Math/MathLesson1.vue') }
      
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
