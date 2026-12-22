import { Route } from "react-router-dom";

import AcademicLevelList from
    "../../modules/academic/academic-levels/pages/AcademicLevelList";

import AcademicLevelCreate from
    "../../modules/academic/academic-levels/pages/AcademicLevelCreate";

import AcademicLevelEdit from
    "../../modules/academic/academic-levels/pages/AcademicLevelEdit";

import FacultyList from
    "../../modules/academic/faculties/pages/FacultyList";

export default function AcademicRoutes() {
    return (
        <>
            <Route path="academic/academic-levels" element={<AcademicLevelList />} />

            <Route path="academic/academic-levels/create" element={<AcademicLevelCreate />} />

            <Route path="academic/academic-levels/:id/edit" element={<AcademicLevelEdit />} />

            <Route path="academic/faculties" element={<FacultyList />} />
        </>
    );
}