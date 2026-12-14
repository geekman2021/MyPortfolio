import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useTranslation } from "react-i18next";

const NotFound = () => {
   const { t } = useTranslation();
   const location = useLocation();

   useEffect(() => {
      console.error(
         "404 Error: User attempted to access non-existent route:",
         location.pathname,
      );
   }, [location.pathname]);

   return (
      <Layout>
         <div className="flex min-h-[70vh] items-center justify-center bg-muted">
            <div className="text-center">
               <h1 className="mb-4 text-4xl font-bold">404</h1>
               <p className="mb-4 text-xl text-muted-foreground">
                  {t("Oops! Page not found")}
               </p>
               <Link
                  to="/"
                  className="text-primary underline hover:text-primary/90"
               >
                  {t("Return to Home")}
               </Link>
            </div>
         </div>
      </Layout>
   );
};

export default NotFound;
