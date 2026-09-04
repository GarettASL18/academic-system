import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";

import ProtectedRoute from "../components/auth/ProtectedRoute";

import DashboardLayout from "../layouts/DashboardLayout";

import DashboardHome from "../pages/dashboard/DashboardHome";

import Students from "../pages/students/Students";

import GradesList from "../pages/grades/GradesList";

import Reports from "../pages/reports/Reports";

import Settings from "../pages/settings/Settings";

import SchoolYear from "../pages/settings/SchoolYear";

import Grades from "../pages/settings/Grades";

import Sections from "../pages/settings/Sections";

import Subjects from "../pages/settings/Subjects";

import Teachers from "../pages/settings/Teachers";

import Users from "../pages/settings/Users";

import EvaluationSystems from "../pages/settings/EvaluationSystems";

import Enrollments from "../pages/enrollments/Enrollments";

import EvaluationSystemConfig
    from "../pages/settings/EvaluationSystemConfig";

import GradeSubjects
    from "../pages/settings/GradeSubjects";


export default function AppRouter() {

    return (

        <Routes>

            {/* LOGIN */}

            <Route
                path="/"
                element={<Login />}
            />


            {/* SISTEMA PROTEGIDO */}

            <Route

                path="/dashboard"

                element={

                    <ProtectedRoute>

                        <DashboardLayout />

                    </ProtectedRoute>

                }

            >

                <Route
                    index
                    element={<DashboardHome />}
                />


                <Route
                    path="students"
                    element={<Students />}
                />


                <Route
                    path="enrollments"
                    element={<Enrollments />}
                />


                <Route
                    path="grades"
                    element={<GradesList />}
                />


                <Route
                    path="reports"
                    element={<Reports />}
                />


                <Route
                    path="settings"
                    element={<Settings />}
                />


                <Route
                    path="settings/school-years"
                    element={<SchoolYear />}
                />


                <Route
                    path="settings/grades"
                    element={<Grades />}
                />


                <Route
                    path="settings/sections"
                    element={<Sections />}
                />


                <Route
                    path="settings/subjects"
                    element={<Subjects />}
                />


                <Route
                    path="settings/teachers"
                    element={<Teachers />}
                />


                <Route
                    path="settings/users"
                    element={<Users />}
                />


                <Route
                    path="settings/evaluation-systems"
                    element={<EvaluationSystems />}
                />


                <Route
                    path="settings/evaluation-systems/:id"
                    element={<EvaluationSystemConfig />}
                />


                <Route
                    path="settings/grades/:gradeId/subjects"
                    element={<GradeSubjects />}
                />


                <Route
                    path="settings/grade-subjects/:id/evaluation"
                    element={<EvaluationSystemConfig />}
                />

            </Route>

        </Routes>

    );

}