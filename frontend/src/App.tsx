import {Route,Routes} from "react-router";
import {LoginPage} from "./features/auth/LoginPage";
import { RegisterPage } from "./features/auth/RegisterPage";
import { TaskListPage } from "./features/tasks/TaskListPage";
import { TaskDetailPage } from "./features/tasks/TaskDetailPage";
import { ProtectedRoute } from "./routes/protectedRoute"
import { NotFoundPage } from "./routes/NotFoundPage";
import {LandingPage} from "./features/landing/LandingPage";




function App() {


  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/register" element={<RegisterPage />} />
      {/* Protected: only for logged-in users */}
      <Route element={<ProtectedRoute />}>
        <Route path="/tasks" element={<TaskListPage />} />
        <Route path="/tasks/:id" element={<TaskDetailPage />} />
      </Route>

      <Route path="/" element={< LandingPage />} />
      <Route path="*" element={<NotFoundPage />} />

    </Routes>
  )
   
  
}

export default App
