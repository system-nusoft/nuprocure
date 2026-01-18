import { Button, Input } from 'antd';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'src/assets/svg';

interface props {
  searchMethod: (val: string) => void;
  ref?: any;
}

const InputSearch = forwardRef(({ searchMethod }: props, ref: any) => {
  const [searchInput, setSearchInput] = useState('');
  const [isSearchVisible, setSearchVisible] = useState(false);
  const { t } = useTranslation();
  const toggleSearchVisibility = () => {
    setSearchVisible(!isSearchVisible);
  };

  const handleInputChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  useEffect(() => {
    const debounce = setTimeout(() => {
      searchMethod(searchInput);
    }, 500);

    return () => {
      clearTimeout(debounce);
    };
  }, [searchInput]);

  useImperativeHandle(ref, () => ({
    clearSearch: () => (setSearchInput(''), setSearchVisible(false)),
  }));

  return (
    <div className="col-auto">
      <div className={'cursor_pointer'}>
        <div className="d-flex align-items-center">
          {isSearchVisible && (
            <div className="me-4 mb-3">
              <Input
                placeholder={t('fields.search')}
                value={searchInput}
                onChange={handleInputChange}
              />
            </div>
          )}
          <Button
            className="bg-background rounded-2 d-flex justify-content-center align-items-center cursor_pointer me-2 p-2 mb-3"
            onClick={toggleSearchVisibility}
          >
            <Search />
          </Button>
        </div>
      </div>
    </div>
  );
});

export default InputSearch;
