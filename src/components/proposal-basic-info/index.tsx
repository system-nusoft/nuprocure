import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { InputForm } from '../input-form';

const { Text } = Typography;

export const ProposalBasicInformation = () => {
  const { t } = useTranslation();

  return (
    <div className="rounded-2 mx-4 px-3">
      <div className="row">
        <div className="col-12">
          <InputForm
            name="proposalName"
            label={t('proposal.proposalName')}
            rules={[{ required: true, message: t('fields.proposalNameError') }]}
            placeholder={t('proposal.proposalName')}
          />
        </div>
      </div>
    </div>
  );
};
