"use client";
import React, { useState, useRef, useEffect } from 'react';

interface Option {
  value: string;
  label: string;
}

interface BaseDropdownProps {
  options: Option[];
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  allowCustom?: boolean; // If true, acts as a Combobox
  style?: React.CSSProperties;
}

export function BaseDropdown({ options, value, onChange, placeholder, allowCustom = false, style }: BaseDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Sync value to input if it's not open
  useEffect(() => {
    if (!isOpen) {
      const opt = options.find(o => o.value === value);
      setInputValue(opt ? opt.label : value);
    }
  }, [value, isOpen, options]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        if (allowCustom) {
           onChange(inputValue);
        } else {
           // revert to selected value
           const opt = options.find(o => o.value === value);
           setInputValue(opt ? opt.label : '');
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [inputValue, allowCustom, onChange, value, options]);

  const filteredOptions = allowCustom 
    ? options.filter(o => o.label.toLowerCase().includes(inputValue.toLowerCase()))
    : options;

  return (
    <div ref={wrapperRef} style={{ position: 'relative', width: '100%', zIndex: isOpen ? 50 : 1, ...style }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            if (!allowCustom) return;
            setInputValue(e.target.value);
            setIsOpen(true);
            onChange(e.target.value);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          style={{
            width: '100%', padding: '10px 14px', paddingRight: 36, borderRadius: 10,
            border: isOpen ? '1.5px solid #5b3df5' : '1.5px solid #e5e7eb', fontSize: 14, fontWeight: 500,
            background: '#fff', outline: 'none', color: '#111827',
            fontFamily: 'inherit', transition: 'all 0.15s',
            boxShadow: isOpen ? '0 0 0 3px rgba(91,61,245,0.12)' : '0 1px 3px rgba(0,0,0,0.04)',
            cursor: allowCustom ? 'text' : 'pointer'
          }}
          readOnly={!allowCustom}
          onClick={() => setIsOpen(true)}
        />
        <div 
          onClick={() => setIsOpen(!isOpen)}
          style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: isOpen ? '#5b3df5' : '#9ca3af', display: 'flex', transition: 'all 0.15s' }}
        >
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>
      {isOpen && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
          background: '#fff', border: '1px solid #e5e7eb', borderRadius: 10,
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)', zIndex: 50,
          maxHeight: 240, overflowY: 'auto',
          padding: '6px'
        }}>
          {filteredOptions.length > 0 ? filteredOptions.map(opt => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setInputValue(opt.label);
                setIsOpen(false);
              }}
              style={{
                padding: '9px 12px', cursor: 'pointer', borderRadius: 6, fontSize: 14,
                color: value === opt.value ? '#5b3df5' : '#374151',
                background: value === opt.value ? '#f5f3ff' : 'transparent',
                fontWeight: value === opt.value ? 600 : 500,
                transition: 'background 0.1s',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between'
              }}
              onMouseEnter={e => e.currentTarget.style.background = value === opt.value ? '#f5f3ff' : '#f9fafb'}
              onMouseLeave={e => e.currentTarget.style.background = value === opt.value ? '#f5f3ff' : 'transparent'}
            >
              {opt.label}
              {value === opt.value && <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#5b3df5" strokeWidth={3}><polyline points="20 6 9 17 4 12"/></svg>}
            </div>
          )) : (
            <div style={{ padding: '8px 12px', fontSize: 13, color: '#9ca3af', textAlign: 'center' }}>
              No options found
            </div>
          )}
        </div>
      )}
    </div>
  );
}
