import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoute from "@/Components/Auth/ProtectedRoute";
import RoleGuard from "@/Components/Auth/RoleGuard";
import { Skeleton } from "@/Components/ui/skeleton";

const Home = lazy(() => import("../Pages/Dashboard/Home/Home"));
const StoreUsers = lazy(() => import("../Pages/Dashboard/StoreUsers/StoreUsers"));
const DashboardLayout = lazy(() => import("../Pages/Dashboard/DashboardLayout"));
const Pricing = lazy(() => import("@/Pages/Dashboard/Pricing/Pricing"));
const Category = lazy(() => import("@/Pages/Dashboard/Categories/category"));
const AddCategory = lazy(() => import("@/Pages/Dashboard/Categories/AddCategory/AddCategory"));
const AddProduct = lazy(() => import("@/Pages/Dashboard/Products/AddProduct/Addproduct"));
const Product = lazy(() => import("@/Pages/Dashboard/Products/product"));
const LandingLayout = lazy(() => import("@/Pages/LandingPage/LandingLayout"));
const Signup = lazy(() => import("@/Pages/LandingPage/Signup/Signup"));
const LoginForm = lazy(() => import("@/Pages/LandingPage/Login/LoginForm"));
const EmailVer = lazy(() => import("@/Pages/LandingPage/ForgotPass/EmailVer"));
const OtpVer = lazy(() => import("@/Pages/LandingPage/ForgotPass/OtpVer"));
const SetPass = lazy(() => import("@/Pages/LandingPage/ForgotPass/SetPass"));
const Home_LandingPage = lazy(() => import("@/Pages/LandingPage/Home/Home"));
const Discount = lazy(() => import("@/Pages/Dashboard/Discount/Discount"));
const CreateDiscount = lazy(() => import("@/Pages/Dashboard/Discount/CreateDiscount/createDiscount"));

const router = createBrowserRouter([
    {
        element: (
            <ProtectedRoute>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                path: '/dashboard',
                element: <Home />
            },
            {
                path: '/storeusers',
                element: (
                    <RoleGuard allowedRoles={["superadmin", "organization_admin"]}>
                        <StoreUsers />
                    </RoleGuard>
                )
            },
            {
                path: '/pricing',
                element: <Pricing />
            }, {
                path: '/categories',
                element: <Category />,
            },
            {
                path: '/add-category',
                element: (
                    <RoleGuard allowedRoles={["superadmin", "organization_admin"]}>
                        <AddCategory />
                    </RoleGuard>
                )
            },
            {
                path: '/products',
                element: <Product />
            },
            {
                path: '/add-product',
                element: (
                    <RoleGuard allowedRoles={["superadmin", "organization_admin"]}>
                        <AddProduct />
                    </RoleGuard>
                )
            },
            {
                path: '/discount',
                element: <Discount />
            },
            {
                path: '/create-discount',
                element: (
                    <RoleGuard allowedRoles={["superadmin", "organization_admin"]}>
                        <CreateDiscount />
                    </RoleGuard>
                )
            },
        ]
    },
    {
        element: <LandingLayout />,
        children: [
            {
                path: '/',
                element: <Home_LandingPage />
            },
            {
                path: '/signup',
                element: <Signup />
            },
            {
                path: '/login',
                element: <LoginForm />
            },
            {
                path: '/forgot-password',
                element: <EmailVer />
            },
            {
                path: '/verify-otp',
                element: <OtpVer />
            },
            {
                path: '/set-new-password',
                element: <SetPass />
            }
        ]
    }
])


function RouterApp() {

    return (
        <Suspense
            fallback={
                <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-4 p-6">
                    <Skeleton className="h-16 w-full rounded-2xl" />
                    <div className="grid gap-4 md:grid-cols-3">
                        <Skeleton className="h-36 rounded-2xl md:col-span-2" />
                        <Skeleton className="h-36 rounded-2xl" />
                    </div>
                    <Skeleton className="h-72 w-full rounded-2xl" />
                </div>
            }
        >
            <RouterProvider router={router} />
        </Suspense>
    )
}

export default RouterApp
