import { Route, Switch, useRouteMatch } from 'react-router-dom';
import { NotFoundPage } from '../notFoundPage';
import { RoomDetail } from './RoomDetail';
import { RoomsList } from './RoomsList';

export function RoomsPage() {
  const { path } = useRouteMatch();

  return (
    <Switch>
      <Route exact path={`${path}/:id`} render={({ match }) => <RoomDetail key={match.params.id} />} />
      <Route exact path={path}><RoomsList /></Route>
      <Route><NotFoundPage /></Route>
    </Switch>
  );
}
