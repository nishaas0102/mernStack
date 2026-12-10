import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Login from './Auth/Login'
import Dashboard from './component/Dashboard'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contacts'
import Services from './pages/Service'

import Counter from './component/Counter'
import Effects from './Hooks/Effect'
import FetchApi from './Hooks/FetchApi'
import Parent from './component/Parent'
import Reducer from './Hooks/Reducer'

import Course from './component/Course'
import CourseDetails from './component/CourseDetails'

import Student from './component/Student'
import StudentDetails from './component/StudentDetails'
import User from './component/User'
import NotFound from './pages/NotFound'
import ErrorBoundary from './component/ErrorBoundary'
import Todo from './component/Todo'
import TodoApi from './component/TodoApi'
import FileUpload from './pages/FileUpload'
import AIChat from './pages/AIChat'
import { Socket } from 'socket.io-client'
import SocketEg from './pages/SocketEg'
const App = () => {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route path="/dashboard" element={<Dashboard />}>

                    <Route path="home" element={<Home name="kiki" />} />
                    <Route path="about" element={<About />} />
                    <Route path="contact" element={
                      <ErrorBoundary>
                        <Services />
                      </ErrorBoundary>
                    } />
                    <Route path="services" element={
                      <ErrorBoundary>
                        <Services />
                      </ErrorBoundary>
                    } />

                    <Route path="state" element={<Counter />} />
                    <Route path="effect" element={<Effects />} />
                    <Route path="userdata" element={<FetchApi />} />
                    <Route path="props" element={<Parent />} />
                    <Route path="reducer" element={<Reducer />} />
                    <Route path="todo" element={<Todo />} />
                    <Route path="todoapi" element={<TodoApi />} />
                    <Route path="upload" element={<FileUpload />} />
                    <Route path="user" element={<User />} />
                     <Route path="socket" element={<SocketEg />} />
                    <Route path="aichat" element={<AIChat />} />
                    <Route path="course" element={<Course />} />
                    <Route path="course/:id" element={<CourseDetails />} />

                    <Route path="student" element={<Student />}>
                        <Route path=":id" element={<StudentDetails />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>

                </Route>
            </Routes>
        </div>
    )
}

export default App;