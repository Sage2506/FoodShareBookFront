import React, { Component, lazy, Suspense } from 'react';
import { Routes as RouterRoutes, Route } from "react-router-dom";
import withRouter from "./lib/withRouter";
import { connect } from 'react-redux';

import { PageNotFound } from "./components/page_not_found";
import DishesIndex from "./components/dishes";
import DishFormHOC from "./components/dishes/form_hoc";
import DishShowHOC from "./components/dishes/show_hoc";
import IngredientFormHOC from './components/ingredients/form_hoc'
import IngredientShowHOC from "./components/ingredients/show_hoc";
import IngredientsIndex from './components/ingredients';
import RoleShowHOC from './components/roles/show_hoc';
import RolesIndexHOC from './components/roles/index_hoc';
import UsersIndexHOC from './components/users/index_hoc';
import UserFormHOC from './components/users/form_hoc';
import PermissionsIndexHOC from './components/permissions/index_hoc';
import PermissionsFormHOC from './components/permissions/form_hoc';
import PermissionsShowHOC from './components/permissions/show_hoc';
import MeasuresIndexHOC from './components/measures/index_hoc';
import MeasuresShowHOC from "./components/measures/show_hoc";
import MeasureFormHOC from './components/measures/form_hoc';
//import { convertPermisionStringToList } from './lib/common';

const DishFormHOCRouted = withRouter(DishFormHOC);
const DishShowHOCRouted = withRouter(DishShowHOC);
const DishesIndexRouted = withRouter(DishesIndex);
const IngredientFormHOCRouted = withRouter(IngredientFormHOC);
const IngredientShowHOCRouted = withRouter(IngredientShowHOC);
const IngredientsIndexRouted = withRouter(IngredientsIndex);
const MeasureFormHOCRouted = withRouter(MeasureFormHOC);
const MeasuresIndexHOCRouted = withRouter(MeasuresIndexHOC);
const MeasuresShowHOCRouted = withRouter(MeasuresShowHOC);
const PermissionsFormHOCRouted = withRouter(PermissionsFormHOC);
const PermissionsIndexHOCRouted = withRouter(PermissionsIndexHOC);
const PermissionsShowHOCRouted = withRouter(PermissionsShowHOC);
const RoleShowHOCRouted = withRouter(RoleShowHOC);
const RolesIndexHOCRouted = withRouter(RolesIndexHOC);
const UserFormHOCRouted = withRouter(UserFormHOC);
const UsersIndexHOCRouted = withRouter(UsersIndexHOC);

const DishListQuery = lazy(() => import('./components/dishes/DishListQuery'));
export class Routes extends Component {
  render() {
    if (this.props.current_user.id === 1) {
      return (
        <Suspense fallback={<div>Cargando pantalla...</div>}>
          <RouterRoutes>
            <Route path="/" element={<DishListQuery />} />
            <Route path="/dishes/edit/:id" element={<DishFormHOCRouted />} />
            <Route path="/dishes/new" element={<DishFormHOCRouted />} />
            <Route path="/dishes/:id" element={<DishShowHOCRouted />} />
            <Route path="/dishes" element={<DishesIndexRouted />} />
            <Route path="/ingredients/edit/:id" element={<IngredientFormHOCRouted />} />
            <Route path="/ingredients/new" element={<IngredientFormHOCRouted />} />
            <Route path="/ingredients/:id" element={<IngredientShowHOCRouted />} />
            <Route path="/ingredients" element={<IngredientsIndexRouted />} />
            <Route path="/measures/edit/:id" element={<MeasureFormHOCRouted />} />
            <Route path="/measures/new" element={<MeasureFormHOCRouted />} />
            <Route path="/measures/:id" element={<MeasuresShowHOCRouted />} />
            <Route path="/measures" element={<MeasuresIndexHOCRouted />} />
            <Route path="/permissions/edit/:id" element={<PermissionsFormHOCRouted />} />
            <Route path="/permissions/new" element={<PermissionsFormHOCRouted />} />
            <Route path="/permissions/:id" element={<PermissionsShowHOCRouted />} />
            <Route path="/permissions" element={<PermissionsIndexHOCRouted />} />
            <Route path="/roles/:id" element={<RoleShowHOCRouted />} />
            <Route path="/roles" element={<RolesIndexHOCRouted />} />
            <Route path="/users/edit/:id" element={<UserFormHOCRouted />} />
            <Route path="/users" element={<UsersIndexHOCRouted />} />
            <Route path="*" element={<PageNotFound />} />
          </RouterRoutes>
        </Suspense>
      );
    } else {
      return (
        <Suspense fallback={<div>Cargando pantalla...</div>}>
          <RouterRoutes>
            <Route path="/" element={<DishesIndexRouted />} />
            <Route path="/dishes/edit/:id" element={<DishFormHOCRouted />} />
            <Route path="/dishes/new" element={<DishFormHOCRouted />} />
            <Route path="/dishes/:id" element={<DishShowHOCRouted />} />
            <Route path="/ingredients" element={<IngredientsIndexRouted />} />
            <Route path="/ingredients/:id" element={<IngredientShowHOCRouted />} />
            <Route path="/ingredients/edit/:id" element={<IngredientFormHOCRouted />} />
            <Route path="/ingredients/new" element={<IngredientFormHOCRouted />} />
            <Route path="*" element={<PageNotFound />} />
          </RouterRoutes>
        </Suspense>
      );
    }

  }
}

const mapStateToProps = (store) => ({
  current_user: store.userReducer.current_user
})

export default connect(mapStateToProps, null)(Routes);
