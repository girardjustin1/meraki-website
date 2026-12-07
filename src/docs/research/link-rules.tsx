/**
 * Research › Internal-link rules. Rendered from the same data the Journal's
 * content plan uses (src/v2/data/journalPlan.ts), so there is one list.
 */
import { linkRules, type LinkRuleGroup } from '../../v2/data/journalPlan';
import { DocTable } from '../components';

const groups: LinkRuleGroup[] = ['Articles', 'Service pages and hubs', 'Locations, home and Journal', 'Sitewide'];

export const ruleCount = linkRules.length;

export const RuleTable = ({ group }: { group: LinkRuleGroup }) => (
  <DocTable caption={`${group}: rules ${linkRules.filter((r) => r.group === group).map((r) => r.id).join(', ')}.`}>
    <table>
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Rule</th>
          <th scope="col">What Meraki does</th>
          <th scope="col">Seen on Tend</th>
        </tr>
      </thead>
      <tbody>
        {linkRules
          .filter((r) => r.group === group)
          .map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>
                <strong>{r.name}</strong>
              </td>
              <td>{r.rule}</td>
              <td>{r.observed ?? 'Not measured'}</td>
            </tr>
          ))}
      </tbody>
    </table>
  </DocTable>
);

export const ruleGroups = groups;
