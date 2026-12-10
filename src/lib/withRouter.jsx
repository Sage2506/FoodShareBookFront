import React from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';

// Gives class components the match/history/location props that react-router v5 used to inject.
export default function withRouter(Component) {
  function ComponentWithRouter(props) {
    const navigate = useNavigate();
    const params = useParams();
    const location = useLocation();
    const history = {
      goBack: () => navigate(-1),
      push: (to) => navigate(to),
    };
    return <Component {...props} match={{ params }} history={history} location={location} />;
  }
  return ComponentWithRouter;
}
