import React from "react";
import {ModalWithSelectedBotsProps} from "../../../Model/Modal";
import {Form, Modal, Space} from "antd";
import {getBotsId} from "../../../Util/getBotIds";
import sendCommand from "../../../Requests/Commands/sendCommands";
import {customStyles, getBackendUrl, inputRules} from "../../../Util/config";
import {useSelector} from "react-redux";
import {AppState} from "../../../Store/RootReducer";
import CreatableSelect from "react-select/creatable";
import {useTranslation} from "react-i18next";

const DeleteApp: React.FC<ModalWithSelectedBotsProps> = (props: ModalWithSelectedBotsProps) => {
    const renderTitle = (title: string) => (
        <span>
            {title}
        </span>
    );

    const filtersReducer = useSelector((state: AppState) => state.filters);

    const renderItem = (app: string, icon: string) => ({
        value: app,
        label: (
            <Space size={10}>
                <img width={16} src={icon} alt={app} />
                {app}
            </Space>
        ),
    });

    const options: any[] = [];

    {Object.keys(filtersReducer.injections).map((application: string, key: number) => {
        const injection = filtersReducer.injections[application];
        console.log(getBackendUrl(`injects/images/${injection.type}/${application}.png`));

        options.push({
            label: renderTitle(application),
            options: [renderItem(application, getBackendUrl(`injects/images/${injection.type}/${application}.png`))],
        });
    });}

    const [form] = Form.useForm();

    const closeModal = () => {
        props.setVisible(false);
        form.resetFields();
    };
    const formSubmit = () => {
        sendCommand({
            command: "deleteApplication",
            payload: {
                app: form.getFieldsValue()["app"].value,
            },
            botIds: getBotsId(props.selectedBots),
        });

        closeModal();
    };

    const {t} = useTranslation();

    return (
        <Modal
            title={t("DELETE_APP")}
            open={props.visible}
            onCancel={closeModal}
            onOk={() => form.submit()}
            okText={t("DELETE")}
            cancelText={t("MODAL_BUTTON_CANCEL")}
            width={340}
            destroyOnClose
        >
            <Form form={form} layout="vertical" onFinish={formSubmit}>
                <Form.Item label={t("APPLICATION")} name="app" rules={inputRules}>
                    <CreatableSelect styles={customStyles} options={options} />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default DeleteApp;
