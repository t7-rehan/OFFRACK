"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { AccountShell } from "@/components/account/account-shell";
import { useUser } from "@/components/auth/auth-provider";
import { Field, FormError, OtpInput } from "@/components/auth/form-fields";
import { useWishlist } from "@/components/wishlist-context";
import { phoneSchema, profileUpdateSchema, verifyOtpSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/client";

export default function AccountProfilePage() {
  const { user, profile, loading, configured, refreshProfile } = useUser();
  const { count: wishlistCount } = useWishlist();

  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [syncedProfileId, setSyncedProfileId] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  if (profile && profile.id !== syncedProfileId) {
    setSyncedProfileId(profile.id);
    setFullName(profile.full_name ?? "");
    setDob(profile.dob ?? "");
    setGender(profile.gender ?? "");
    setAvatarUrl(profile.avatar_url ?? "");
  }

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [newEmail, setNewEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [updatingEmail, setUpdatingEmail] = useState(false);

  const [newPhone, setNewPhone] = useState("+91");
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [phoneOtp, setPhoneOtp] = useState("");
  const [phoneStatus, setPhoneStatus] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [updatingPhone, setUpdatingPhone] = useState(false);

  const handleAvatarUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user || !configured) return;
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
      setError("Please choose an image file under 2 MB.");
      return;
    }

    setUploadingAvatar(true);
    setError(null);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${user.id}/avatar-${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
      if (uploadErr) {
        setError(uploadErr.message);
        return;
      }
      const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
      const nextUrl = urlData.publicUrl;
      setAvatarUrl(nextUrl);

      await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName || user.email || "OFFRACK Member",
          dob,
          gender,
          avatar_url: nextUrl,
        }),
      });
      await refreshProfile();
      setSaved(true);
    } catch {
      setError("Unable to upload avatar.");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaved(false);

    const parsed = profileUpdateSchema.safeParse({
      full_name: fullName,
      dob,
      gender,
      avatar_url: avatarUrl,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your profile details.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to update profile.");
        return;
      }
      await refreshProfile();
      setSaved(true);
    } catch {
      setError("Network error while saving profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleEmailChange = async (e: FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    setEmailStatus(null);
    if (!newEmail.includes("@")) {
      setEmailError("Enter a valid email address.");
      return;
    }
    if (!configured) return;

    setUpdatingEmail(true);
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.updateUser({ email: newEmail.trim() });
      if (err) {
        setEmailError(err.message);
        return;
      }
      setEmailStatus(`Verification link sent to ${newEmail.trim()}. Confirm to complete the change.`);
      setNewEmail("");
    } catch {
      setEmailError("Unable to request email change.");
    } finally {
      setUpdatingEmail(false);
    }
  };

  const handlePhoneChangeSend = async (e: FormEvent) => {
    e.preventDefault();
    setPhoneError(null);
    setPhoneStatus(null);
    const parsed = phoneSchema.safeParse({ phone: newPhone });
    if (!parsed.success) {
      setPhoneError(parsed.error.issues[0]?.message ?? "Invalid phone number.");
      return;
    }
    if (!configured) return;

    setUpdatingPhone(true);
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.updateUser({ phone: parsed.data.phone });
      if (err) {
        setPhoneError(err.message);
        return;
      }
      setNewPhone(parsed.data.phone);
      setPhoneOtpSent(true);
    } catch {
      setPhoneError("Unable to send verification code.");
    } finally {
      setUpdatingPhone(false);
    }
  };

  const handlePhoneChangeVerify = async (e: FormEvent) => {
    e.preventDefault();
    setPhoneError(null);
    const parsed = verifyOtpSchema.safeParse({ phone: newPhone, token: phoneOtp });
    if (!parsed.success) {
      setPhoneError(parsed.error.issues[0]?.message ?? "Invalid OTP.");
      return;
    }
    if (!configured) return;

    setUpdatingPhone(true);
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.verifyOtp({
        phone: parsed.data.phone,
        token: parsed.data.token,
        type: "phone_change",
      });
      if (err) {
        setPhoneError(err.message);
        return;
      }
      await refreshProfile();
      setPhoneOtpSent(false);
      setPhoneOtp("");
      setPhoneStatus("Phone number verified and updated.");
    } catch {
      setPhoneError("Unable to verify phone change.");
    } finally {
      setUpdatingPhone(false);
    }
  };

  const displayInitial = (fullName || user?.email || user?.phone || "U")[0]?.toUpperCase() ?? "U";

  return (
    <AccountShell
      title="Overview & Profile"
      description="Your personal details, saved shortcuts, and verified sign-in identities."
      activeHref="/account"
    >
      {loading ? (
        <div className="h-64 animate-pulse rounded-3xl bg-sand" />
      ) : (
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <Link
              href="/account/orders"
              className="rounded-3xl border border-hairline bg-paper p-5 transition-colors hover:border-foreground"
            >
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Orders</p>
              <p className="mt-2 text-sm font-medium">View order history &amp; tracking</p>
            </Link>
            <Link
              href="/account/addresses"
              className="rounded-3xl border border-hairline bg-paper p-5 transition-colors hover:border-foreground"
            >
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Addresses</p>
              <p className="mt-2 text-sm font-medium">Manage saved shipping addresses</p>
            </Link>
            <Link
              href="/account/wishlist"
              className="rounded-3xl border border-hairline bg-paper p-5 transition-colors hover:border-foreground"
            >
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Wishlist</p>
              <p className="mt-2 text-sm font-medium tabular-nums">
                {wishlistCount} {wishlistCount === 1 ? "saved piece" : "saved pieces"}
              </p>
            </Link>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="max-w-xl space-y-5 rounded-3xl border border-hairline bg-paper p-6 md:p-8"
          >
            <h2 className="text-display-s">Personal details</h2>
            <FormError message={error} />
            {saved && (
              <p role="status" className="rounded-2xl bg-butter/40 px-4 py-3 text-sm font-medium">
                Profile updated.
              </p>
            )}

            <div className="flex items-center gap-4">
              {avatarUrl ? (
                <Image
                  src={avatarUrl}
                  alt={fullName || "Avatar"}
                  width={64}
                  height={64}
                  className="size-16 rounded-full border border-hairline object-cover"
                />
              ) : (
                <span className="flex size-16 items-center justify-center rounded-full bg-sand text-lg font-semibold">
                  {displayInitial}
                </span>
              )}
              <div>
                <label className="inline-flex h-10 cursor-pointer items-center rounded-full border border-hairline bg-paper px-4 text-xs font-medium transition-colors hover:border-foreground">
                  {uploadingAvatar ? "Uploading..." : "Upload avatar"}
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploadingAvatar}
                    onChange={handleAvatarUpload}
                    className="sr-only"
                  />
                </label>
                <p className="mt-1 text-xs text-muted">PNG or JPG up to 2 MB.</p>
              </div>
            </div>

            <Field
              id="profile-name"
              label="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="profile-dob"
                label="Date of birth"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
              <div>
                <label htmlFor="profile-gender" className="block text-xs font-semibold tracking-wider text-muted uppercase">
                  Fit preference
                </label>
                <select
                  id="profile-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
                >
                  <option value="">Select</option>
                  <option value="women">Women</option>
                  <option value="men">Men</option>
                  <option value="unisex">Unisex</option>
                  <option value="prefer_not_to_say">Prefer not to say</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-12 items-center rounded-full bg-foreground px-7 text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </form>

          <div className="grid max-w-3xl gap-6 md:grid-cols-2">
            <form onSubmit={handleEmailChange} noValidate className="space-y-4 rounded-3xl border border-hairline bg-paper p-6">
              <h3 className="text-base font-medium">Verified email</h3>
              <p className="text-xs text-muted">Current: {user?.email ?? "Not linked"}</p>
              <FormError message={emailError} />
              {emailStatus && <p role="status" className="rounded-2xl bg-butter/40 px-3 py-2 text-xs">{emailStatus}</p>}
              <Field
                id="change-email"
                label="New email (requires verification)"
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="new@example.com"
              />
              <button
                type="submit"
                disabled={updatingEmail}
                className="inline-flex h-11 items-center rounded-full border border-hairline bg-paper px-5 text-xs font-medium transition-colors hover:border-foreground disabled:opacity-50"
              >
                {updatingEmail ? "Sending..." : "Send verification email"}
              </button>
            </form>

            <div className="space-y-4 rounded-3xl border border-hairline bg-paper p-6">
              <h3 className="text-base font-medium">Verified mobile</h3>
              <p className="text-xs text-muted">Current: {user?.phone ?? "Not linked"}</p>
              <FormError message={phoneError} />
              {phoneStatus && <p role="status" className="rounded-2xl bg-butter/40 px-3 py-2 text-xs">{phoneStatus}</p>}

              {!phoneOtpSent ? (
                <form onSubmit={handlePhoneChangeSend} noValidate className="space-y-4">
                  <Field
                    id="change-phone"
                    label="New mobile (OTP required)"
                    type="tel"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+919876543210"
                  />
                  <button
                    type="submit"
                    disabled={updatingPhone}
                    className="inline-flex h-11 items-center rounded-full border border-hairline bg-paper px-5 text-xs font-medium transition-colors hover:border-foreground disabled:opacity-50"
                  >
                    {updatingPhone ? "Sending..." : "Send OTP"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePhoneChangeVerify} noValidate className="space-y-4">
                  <OtpInput value={phoneOtp} onChange={setPhoneOtp} disabled={updatingPhone} />
                  <button
                    type="submit"
                    disabled={updatingPhone}
                    className="inline-flex h-11 items-center rounded-full bg-foreground px-5 text-xs font-medium text-background disabled:opacity-50"
                  >
                    {updatingPhone ? "Verifying..." : "Verify & update"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </AccountShell>
  );
}
