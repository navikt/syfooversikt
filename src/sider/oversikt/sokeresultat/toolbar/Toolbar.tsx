import TildelVeileder from "./TildelVeileder";
import React, { useEffect, useState } from "react";
import PaginationContainer, {
  PAGINATED_NUMBER_OF_ITEMS,
} from "@/sider/oversikt/sokeresultat/toolbar/PaginationContainer";
import { useGetFeatureToggles } from "@/data/unleash/unleashQueryHooks";
import PaginationLabel from "@/sider/oversikt/sokeresultat/toolbar/TildelOppfolgingsenhet/PaginationLabel";
import { LocalAlert } from "@navikt/ds-react";
import TildelOppfolgingsenhet from "./TildelOppfolgingsenhet/TildelOppfolgingsenhet";

export interface FeedbackNotification {
  type: "success" | "warning" | "error";
  text: string;
}

export interface Props {
  isAllSelected: boolean;
  numberOfItemsTotal: number;
  checkAllHandler: (checked: boolean) => void;
  onPageChange: (startItem: number, endItem: number) => void;
  selectedPersoner: string[];
  setSelectedPersoner: (personer: string[]) => void;
}

export interface PageInfoType {
  firstVisibleIndex: number;
  lastVisibleIndex: number;
}

export default function Toolbar(props: Props) {
  const { toggles } = useGetFeatureToggles();
  const [pageInfo, setPageInfo] = useState<PageInfoType>({
    firstVisibleIndex: 0,
    lastVisibleIndex: PAGINATED_NUMBER_OF_ITEMS,
  });
  const [tableFeedbackNotification, setTableFeedbackNotification] = useState<
    FeedbackNotification | undefined
  >();

  useEffect(() => {
    if (tableFeedbackNotification) {
      const timer = setTimeout(() => {
        setTableFeedbackNotification(undefined);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [tableFeedbackNotification]);

  useEffect(() => {
    if (props.selectedPersoner.length > 0) {
      setTableFeedbackNotification(undefined);
    }
  }, [props.selectedPersoner]);

  return (
    <>
      <PaginationLabel
        pageInfo={pageInfo}
        numberOfItemsTotal={props.numberOfItemsTotal}
        selectedPersoner={props.selectedPersoner}
      />
      <div
        className={`flex flex-col bg-ax-bg-default sticky top-0 z-2 rounded border border-ax-border-neutral-subtle shadow-md`}
      >
        <section className="flex flex-row items-center justify-between">
          <div className="flex items-center p-2 gap-2">
            <TildelVeileder
              selectedPersoner={props.selectedPersoner}
              handleSelectAll={props.checkAllHandler}
              setTableFeedbackNotification={setTableFeedbackNotification}
            />
            {toggles.isTildelOppfolgingsenhetEnabled && (
              <TildelOppfolgingsenhet
                selectedPersoner={props.selectedPersoner}
                setSelectedPersoner={props.setSelectedPersoner}
                setTableFeedbackNotification={setTableFeedbackNotification}
              />
            )}
          </div>
          <PaginationContainer
            numberOfItemsTotal={props.numberOfItemsTotal}
            onPageChange={props.onPageChange}
            setPageInfo={setPageInfo}
          />
        </section>
        {!!tableFeedbackNotification && (
          <LocalAlert
            status={tableFeedbackNotification.type}
            size="small"
            className="mx-2 mb-2"
          >
            <LocalAlert.Header>
              <LocalAlert.Title>
                {tableFeedbackNotification.text}
              </LocalAlert.Title>
              <LocalAlert.CloseButton
                onClick={() => setTableFeedbackNotification(undefined)}
              />
            </LocalAlert.Header>
          </LocalAlert>
        )}
      </div>
    </>
  );
}
