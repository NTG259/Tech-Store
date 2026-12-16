import React, { useEffect, useState } from "react";
import Header from "../../layout/client/Header";
import Footer from "../../layout/client/Footer";
import PageBanner from "../../layout/client/magic/PageBanner";
import magicAntdTheme from "../../layout/client/magic/antdTheme";
import { ConfigProvider, Upload, message, Image } from 'antd';
import { useNavigate } from "react-router-dom";
import { ImagePlus, UserRound } from "lucide-react";
import { uploadToCloudinary } from "../../service/img/api";
import { fetchProfileAPI, updateProfileAPI } from "../../service/user/api";
import "../../layout/client/magic/magic.css";

// Hàm chuyển đổi file sang base64 để preview
const getBase64 = (file) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
    });

function FormField({ label, value, onChange, disabled, placeholder, required }) {
    const id = `profile-${label}`;
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={id} className="magic-label">
                {label} {required && <span className="text-[#e48b74] ml-1">*</span>}
            </label>
            <input
                id={id}
                type="text"
                value={value}
                onChange={(e) => onChange && onChange(e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
                className="magic-input h-[50px]"
            />
        </div>
    );
}

const Profile = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        full_name: "",
        phone_number: "",
        email: "",
        address: "",
        avatar: "https://via.placeholder.com/298x166" // Ảnh mặc định
    });
    const [loading, setLoading] = useState(false);

    // Các state phục vụ việc upload và preview
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState("");
    const [fileList, setFileList] = useState([]);

    const setField = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

    // Load profile từ API khi mở trang
    useEffect(() => {
        const loadProfile = async () => {
            try {
                setLoading(true);
                const res = await fetchProfileAPI();
                const user = res?.data || res;

                if (!user) return;

                setForm((prev) => ({
                    ...prev,
                    full_name: user.full_name || "",
                    phone_number: user.phone_number || "",
                    email: user.email || "",
                    address: user.address || "",
                    avatar: user.avatar || prev.avatar,
                }));
            } catch {
                message.error("Không thể tải thông tin hồ sơ");
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, []);

    // Logic xử lý Preview
    const handlePreview = async (file) => {
        if (!file.url && !file.preview) {
            file.preview = await getBase64(file.originFileObj);
        }
        setPreviewImage(file.url || file.preview);
        setPreviewOpen(true);
    };

    // Logic xử lý thay đổi file
    const handleChange = ({ fileList: newFileList }) => setFileList(newFileList);

    // Logic Upload lên Cloudinary
    const handleCustomUpload = async (options) => {
        try {
            await uploadToCloudinary({
                ...options,
                onSuccess: (data, file) => {
                    setForm(prev => ({ ...prev, avatar: data.secure_url }));
                    message.success("Tải ảnh lên thành công!");
                    options.onSuccess(data, file);
                },
                onError: (err) => {
                    message.error("Lỗi khi tải ảnh lên!");
                    options.onError(err);
                }
            });
        } catch {
            message.error("Đã xảy ra lỗi hệ thống!");
        }
    };

    const handleSaveChanges = async () => {
        // 2. Thêm logic Validate kiểm tra không null / khoảng trắng
        if (!form.full_name || !form.full_name.trim()) {
            return message.error("Vui lòng nhập họ và tên!");
        }
        if (!form.phone_number || !form.phone_number.trim()) {
            return message.error("Vui lòng nhập số điện thoại!");
        }

        try {
            const payload = {
                full_name: form.full_name,
                phone_number: form.phone_number,
                address: form.address,
                avatar: form.avatar,
            };
            const res = await updateProfileAPI(payload);
            const updated = res?.data || res;

            if (updated) {
                setForm((prev) => ({
                    ...prev,
                    full_name: updated.full_name || prev.full_name,
                    phone_number: updated.phone_number || prev.phone_number,
                    address: updated.address || prev.address,
                    avatar: updated.avatar || prev.avatar,
                }));
            }

            message.success("Đã lưu thay đổi thành công!");
        } catch (error) {
            message.error(
                error?.response?.data?.message ||
                error?.message ||
                "Cập nhật hồ sơ thất bại"
            );
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };


    return (
        <div className="magic-page min-h-screen">
            <Header />
            <PageBanner eyebrow="Hồ sơ phù thủy" title="Tài khoản" highlight="của tôi" />

            <main className="max-w-[1170px] mx-auto px-6 pt-6 pb-24">
                <div className="magic-card max-w-[870px] mx-auto p-6 md:p-10">
                    <div className="flex flex-col md:flex-row gap-10">
                        {/* Ảnh đại diện */}
                        <div className="flex flex-col items-center gap-4 md:w-[200px] shrink-0">
                            <button
                                type="button"
                                className="magic-focus relative w-36 h-36 rounded-full overflow-hidden border-2 border-[var(--gold)]/60 bg-[var(--ink)] flex items-center justify-center cursor-pointer shadow-[0_0_30px_rgba(232,194,119,0.2)]"
                                onClick={() => {
                                    setPreviewImage(form.avatar);
                                    setPreviewOpen(true);
                                }}
                                aria-label="Xem ảnh đại diện"
                            >
                                <UserRound size={56} strokeWidth={1} className="absolute text-[var(--gold)]/60" />
                                <img
                                    src={form.avatar}
                                    alt=""
                                    className="relative w-full h-full object-cover"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                />
                            </button>

                            <ConfigProvider theme={magicAntdTheme}>
                                <Upload
                                    customRequest={handleCustomUpload}
                                    fileList={fileList}
                                    onPreview={handlePreview}
                                    onChange={handleChange}
                                    maxCount={1}
                                    showUploadList={false}
                                    accept="image/*"
                                >
                                    <button type="button" className="btn-ghost !py-2 text-sm cursor-pointer">
                                        <ImagePlus size={16} /> Đổi ảnh
                                    </button>
                                </Upload>
                            </ConfigProvider>
                        </div>

                        {/* Thông tin */}
                        <div className="flex-1">
                            <h2 className="font-display text-3xl font-semibold text-[var(--cream)] mb-6">Cập nhật thông tin</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <FormField label="Họ và tên" value={form.full_name} onChange={setField("full_name")} required />
                                <FormField label="Số điện thoại" value={form.phone_number} onChange={setField("phone_number")} required />
                                <FormField label="Email" value={form.email} disabled />
                                <FormField label="Địa chỉ" value={form.address} onChange={setField("address")} />
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-4 mt-10">
                                <button type="button" onClick={handleCancel} className="btn-ghost cursor-pointer">
                                    Hủy bỏ
                                </button>
                                <button type="button" onClick={handleSaveChanges} disabled={loading} className="btn-gold cursor-pointer">
                                    Lưu thay đổi
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Xem ảnh lớn */}
                    {previewImage && (
                        <ConfigProvider theme={magicAntdTheme}>
                            <Image
                                wrapperStyle={{ display: 'none' }}
                                preview={{
                                    visible: previewOpen,
                                    onVisibleChange: (visible) => setPreviewOpen(visible),
                                    afterOpenChange: (visible) => !visible && setPreviewImage(''),
                                }}
                                src={previewImage}
                            />
                        </ConfigProvider>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Profile;
