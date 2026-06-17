// استيراد مكتبات React و MUI الضرورية
import * as React from "react";
import {
  ThemeProvider,
  createTheme,
  styled,
} from "@mui/material/styles";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";

// استيراد المكونات الداخلية
import TopBar from "./components/TopBar";
import SideBar from "./components/SideBar";
import { getDesignTokens } from "./theme";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

// مكوّن بسيط لتحديد مساحة الرأس حتى لا يختلط المحتوى مع الـ AppBar
const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // ضروري لتثبيت المحتوى تحت الـ AppBar
  ...theme.mixins.toolbar,
}));

export default function MiniDrawer() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  // حالة للتحكم بفتح/غلق القائمة الجانبية (SideBar)
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  // حالة للتحكم بالوضع الليلي/النهاري (Dark/Light Mode)
  const [mode, setMode] = React.useState(
    Boolean(localStorage.getItem("currentMode"))
      ? localStorage.getItem("currentMode")
      : "light"
  );

  // حالة المستخدم المسجل الدخول
  const [user, setUser] = React.useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  // التحقق من حالة تسجيل الدخول وتوجيه المستخدم
  React.useEffect(() => {
    if (!user && !isLoginPage) {
      navigate("/login");
    } else if (user && isLoginPage) {
      navigate("/");
    }
  }, [user, isLoginPage, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  // إنشاء الثيم الديناميكي بناءً على الوضع الحالي
  const theme = React.useMemo(
    () => createTheme(getDesignTokens(mode)),
    [mode]
  );

  // إذا كنا في صفحة تسجيل الدخول، نعرض المحتوى فقط بدون أشرطة القوائم والتحكم
  if (isLoginPage) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Outlet context={{ setUser }} />
      </ThemeProvider>
    );
  }

  // إذا لم يكن هناك مستخدم مسجل، لا نعرض شيئاً ريثما يتم التحويل لصفحة تسجيل الدخول
  if (!user) {
    return null;
  }

  return (
    <ThemeProvider theme={theme}>
      {/* الحاوية الرئيسية للمشروع */}
      <Box sx={{ display: "flex" }}>
        {/* يضمن تنسيق افتراضي موحد (reset للـ CSS) */}
        <CssBaseline />

        {/* شريط الأدوات العلوي */}
        <TopBar
          open={open}
          handleDrawerOpen={handleDrawerOpen}
          setMode={setMode}
        />

        {/* القائمة الجانبية */}
        <SideBar
          open={open}
          handleDrawerClose={handleDrawerClose}
          user={user}
          onLogout={handleLogout}
        />

        {/* منطقة المحتوى الرئيسي */}
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader />
          {/* مكان لتبديل الصفحات عبر react-router */}
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
