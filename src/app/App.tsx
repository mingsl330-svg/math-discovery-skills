import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import LearningMap from "@/pages/LearningMap";
import KnowledgePage from "@/pages/KnowledgePage";
import MasteryCheck from "@/pages/MasteryCheck";
import ParentDashboard from "@/pages/ParentDashboard";
import Placeholder from "@/pages/Placeholder";

export default function App() {
  return (
    <>
      <nav className="app-nav">
        <span className="logo">
          <span className="logo-mark" aria-hidden />
          Organic Discovery Lab
        </span>
        <NavLink to="/home">首页</NavLink>
        <NavLink to="/map">学习地图</NavLink>
        <NavLink to="/learn/carbonyl-nucleophilic-addition">样板模块</NavLink>
        <NavLink to="/parent/dashboard">家长端</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/map" element={<LearningMap />} />
        <Route
          path="/functional-groups"
          element={<Placeholder title="官能团地图" note="官能团高亮识别（待实现）" />}
        />
        <Route
          path="/lab/electron-flow"
          element={<Placeholder title="电子与机理实验室" note="自由探索电子流动（待实现）" />}
        />
        <Route path="/learn/:slug" element={<KnowledgePage />} />
        <Route path="/mastery/:knowledgeId" element={<MasteryCheck />} />
        <Route
          path="/remediation/:topicId"
          element={<Placeholder title="补救学习路径" note="按错误类型回到对应模块（待实现）" />}
        />
        <Route path="/parent/dashboard" element={<ParentDashboard />} />
        <Route
          path="/parent/guide/:knowledgeId"
          element={<Placeholder title="家长陪学建议" note="每个模块 3 个引导问题（待实现）" />}
        />
        <Route path="*" element={<Placeholder title="页面不存在" note="检查一下地址吧。" />} />
      </Routes>
    </>
  );
}
